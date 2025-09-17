/*
//  Current file load the correct config file based on the NODE_ENV variable.
//  Supported: qa (default), staging, production 
*/

import "dotenv/config";
import { AppConfig } from "./types";

const env = process.env.NODE_ENV || "qa";

let config : AppConfig;
switch (env) {
  case "staging":
    config = require("./staging").default;
    break;
  case "prod":
  case "production":
    config = require("./prod").default;
    break;
  case "qa":
  default:
    config = require("./qa").default;
    break;
}

export default config;