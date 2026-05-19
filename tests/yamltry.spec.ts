import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import YAML from 'yaml';
import path from 'path';
//Read file
const file=fs.readFileSync('./tests/testdata/users.yaml', 'utf8');
//Parse YAML--> JSON Object
const testData=YAML.parse(file);
console.log(testData);
