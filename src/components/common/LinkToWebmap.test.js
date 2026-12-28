import React from 'react';
import { render, screen } from '@testing-library/react';
import LinkToWebmap, { getWebmapUrl } from './LinkToWebmap';

describe('LinkToWebmap', () => {
  const originalDomain = process.env.REACT_APP_WEBMAP_DOMAIN;

  beforeAll(() => {
    process.env.REACT_APP_WEBMAP_DOMAIN = 'https://map.treetracker.org';
  });

  afterAll(() => {
    process.env.REACT_APP_WEBMAP_DOMAIN = originalDomain;
  });

  it('builds the tree url with the /trees/ path', () => {
    expect(getWebmapUrl('tree', 123)).toBe(
      'https://map.treetracker.org/trees/123'
    );
  });

  it('builds the grower url with the /planters/ path', () => {
    expect(getWebmapUrl('user', 456)).toBe(
      'https://map.treetracker.org/planters/456'
    );
  });

  it('renders a link to the new web map url', () => {
    render(<LinkToWebmap value={789} type="tree" />);
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      'https://map.treetracker.org/trees/789'
    );
  });
});
