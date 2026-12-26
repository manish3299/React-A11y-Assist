import { afterEach, expect, it, vi } from 'vitest';
import { runVoiceCommand } from './voiceCommands';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('recognizes the configured commands within a spoken sentence', () => {
  const style = { fontSize: '' };
  vi.stubGlobal('document', { body: { style } });

  runVoiceCommand('Please INCREASE font size');
  expect(style.fontSize).toBe('larger');
  runVoiceCommand('  reset font size  ');
  expect(style.fontSize).toBe('');
});

it('leaves the current style alone for unknown commands', () => {
  const style = { fontSize: '18px' };
  vi.stubGlobal('document', { body: { style } });

  runVoiceCommand('next');
  expect(style.fontSize).toBe('18px');
});

it('runs only the first matching entry in the configuration', () => {
  const style = { fontSize: '' };
  vi.stubGlobal('document', { body: { style } });

  runVoiceCommand('reset font size and increase font size');
  expect(style.fontSize).toBe('larger');
});
