'use strict';

const fs    = require('fs');
const path  = require('path');
const os    = require('os');
const https = require('https');

const SUITE_DIR        = path.join(os.homedir(), 'Library', 'Application Support', 'tranquility-suite');
const SESSION_PATH     = path.join(SUITE_DIR, 'session.json');
const CACHE_PATH       = path.join(SUITE_DIR, 'profiles-cache.json');
const APPSETTINGS_PATH = path.join(SUITE_DIR, 'appsettings.json');
const PROFILES_URL     = 'https://raw.githubusercontent.com/RealCoolclint/launcher-profiles/main/profiles.json';

function ensureSuiteDir() {
  if (!fs.existsSync(SUITE_DIR)) fs.mkdirSync(SUITE_DIR, { recursive: true });
}

function readSession() {
  try {
    if (!fs.existsSync(SESSION_PATH)) return null;
    const data = JSON.parse(fs.readFileSync(SESSION_PATH, 'utf-8'));
    if (data.expiresAt && new Date(data.expiresAt) < new Date()) return null;
    return data;
  } catch (e) { return null; }
}

function writeSession(profile, durationChoice, appName) {
  ensureSuiteDir();
  const expiresAt = (() => {
    if (durationChoice === 'always') return null;
    const d = new Date();
    if (durationChoice === 'today') d.setHours(23, 59, 59, 0);
    if (durationChoice === '7days') d.setDate(d.getDate() + 7);
    return d.toISOString();
  })();
  const session = {
    version: 2, writtenBy: appName, writtenAt: new Date().toISOString(), expiresAt,
    profileId: profile.id, profileName: `${profile.firstName} ${profile.lastName}`,
    profileRole: profile.role, profileAvatar: profile.avatar,
    profileInitiales: profile.initiales, profileColor: profile.color
  };
  fs.writeFileSync(SESSION_PATH, JSON.stringify(session, null, 2), 'utf-8');
  return session;
}

function syncProfiles(appKey) {
  return new Promise((resolve) => {
    https.get(PROFILES_URL, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(raw);
          ensureSuiteDir();
          fs.writeFileSync(CACHE_PATH, JSON.stringify(json, null, 2), 'utf-8');
          const profiles = (Array.isArray(json) ? json : (json.profiles || [])).filter(p => p.appPermissions?.[appKey]);
          resolve({ online: true, profiles });
        } catch (e) { resolve(readCachedProfiles(appKey)); }
      });
    }).on('error', () => resolve(readCachedProfiles(appKey)));
  });
}

function readCachedProfiles(appKey) {
  try {
    const json = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8'));
    const profiles = (Array.isArray(json) ? json : (json.profiles || [])).filter(p => p.appPermissions?.[appKey]);
    return { online: false, profiles };
  } catch (e) { return { online: false, profiles: [] }; }
}

function loadAppSettings(profileId, appKey) {
  try {
    if (!fs.existsSync(APPSETTINGS_PATH)) return { _source: 'empty' };
    const data = JSON.parse(fs.readFileSync(APPSETTINGS_PATH, 'utf-8'));
    const machinePart = data._machine?.[appKey] || {};
    const profilePart = data[profileId]?.[appKey] || {};
    return { ...machinePart, ...profilePart, _source: Object.keys(profilePart).length ? 'profile' : 'machine' };
  } catch (e) { return { _source: 'error' }; }
}

function saveAppSettings(profileId, appKey, settings) {
  try {
    ensureSuiteDir();
    let data = {};
    if (fs.existsSync(APPSETTINGS_PATH)) data = JSON.parse(fs.readFileSync(APPSETTINGS_PATH, 'utf-8'));
    if (!data[profileId]) data[profileId] = {};
    if (!data[profileId][appKey]) data[profileId][appKey] = {};
    data[profileId][appKey] = { ...data[profileId][appKey], ...settings };
    fs.writeFileSync(APPSETTINGS_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (e) { return false; }
}

function saveMachineSettings(appKey, settings) {
  try {
    ensureSuiteDir();
    let data = {};
    if (fs.existsSync(APPSETTINGS_PATH)) data = JSON.parse(fs.readFileSync(APPSETTINGS_PATH, 'utf-8'));
    if (!data._machine) data._machine = {};
    if (!data._machine[appKey]) data._machine[appKey] = {};
    data._machine[appKey] = { ...data._machine[appKey], ...settings };
    fs.writeFileSync(APPSETTINGS_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (e) { return false; }
}

module.exports = {
  readSession, writeSession,
  syncProfiles, readCachedProfiles,
  loadAppSettings, saveAppSettings, saveMachineSettings,
  SUITE_DIR, SESSION_PATH, CACHE_PATH, APPSETTINGS_PATH
};
