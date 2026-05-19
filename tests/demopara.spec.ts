import { test } from '@playwright/test';
import XLSX from 'xlsx';

const workbook=XLSX.readFile('./tests/testdata/Creds.xlsx');
const workSheet=workbook.Sheets[workbook.SheetNames[0]];
const data=XLSX.utils.sheet_to_json(workSheet);
console.log(data);
