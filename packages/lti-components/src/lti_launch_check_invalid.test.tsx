import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import LtiLaunchCheck from './lti_launch_check.js';

vi.mock('@atomicjolt/lti-client', async () => {
  const originalModule = await vi.importActual('@atomicjolt/lti-client') as typeof import('@atomicjolt/lti-client');
  return {
    __esModule: true,
    ...originalModule,
    ltiLaunch: () => false,
  };
});

describe('LtiLaunchCheck', () => {

  it('renders error message when isValid is false', async () => {
    const mockStateValidation = {
      state: 'invalidState',
      stateVerified: false,
      ltiStorageParams: {
        target: 'example.com',
        originSupportBroken: false,
        platformOIDCUrl: 'https://example.com/oidc',
      },
    };

    render(
      <LtiLaunchCheck stateValidation={mockStateValidation}>
        <div>Content that won't be rendered</div>
      </LtiLaunchCheck>
    );
    
    const validContent = await screen.findByText('Invalid request. Please reload the page.');
    expect(validContent).toBeDefined();
  });

});
