// @ts-check

// External dependencies
import base from '@pxlatte/eslint-config';
import expo from '@pxlatte/eslint-config/expo';
import typescript from '@pxlatte/eslint-config/typescript';
import { defineConfig } from 'eslint/config';

export default defineConfig([...base, ...typescript, ...expo]);
