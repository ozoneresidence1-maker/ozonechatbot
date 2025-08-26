#!/bin/bash
export NODE_ENV=production
export PORT=3001
npm install --production
node server.js
