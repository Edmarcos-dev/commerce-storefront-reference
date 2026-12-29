import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SERVICE_PAGES, getServicePageByPath } from '../data/servicePages.ts';
import { CORE_SERVICES } from '../data/shopData.ts';
import { buildAbsoluteUrl, HOME_SEO, resolveRoutePath } from './seo.ts';

test('every core service has a unique dedicated SEO service page', () => {
  const serviceIds = new Set(CORE_SERVICES.map((s) => s.id));
  const pageIds = new Set(SERVICE_PAGES.map((p) => p.serviceId));
  const pagePaths = new Set(SERVICE_PAGES.map((p) => p.path));

  assert.equal(pageIds.size, serviceIds.size);
  assert.equal(pagePaths.size, SERVICE_PAGES.length);
  for (const id of serviceIds) {
    assert.ok(pageIds.has(id), `Missing dedicated page for service: ${id}`);
  }
});

test('all page titles and meta descriptions stay inside Google snippet guidelines', () => {
  assert.ok(HOME_SEO.title.length >= 30 && HOME_SEO.title.length <= 65);
  assert.ok(HOME_SEO.description.length >= 120 && HOME_SEO.description.length <= 165);

  for (const page of SERVICE_PAGES) {
    assert.ok(
      page.seoTitle.length >= 30 && page.seoTitle.length <= 65,
      `Title out of range for ${page.slug}: ${page.seoTitle.length}`
    );
    assert.ok(
      page.seoDescription.length >= 120 && page.seoDescription.length <= 165,
      `Description out of range for ${page.slug}: ${page.seoDescription.length}`
    );
    assert.ok(page.faqs.length >= 3, `Expected at least 3 FAQs for ${page.slug}`);
  }
});

test('route helpers normalize trailing slashes and resolve service pages', () => {
  assert.equal(resolveRoutePath(''), '/');
  assert.equal(resolveRoutePath('/services/engine-diagnostics-denver/'), '/services/engine-diagnostics-denver');
  assert.equal(
    getServicePageByPath('/services/brake-suspension-denver/')?.serviceId,
    'brake-suspension'
  );
  assert.equal(getServicePageByPath('/services/does-not-exist'), undefined);
  assert.equal(
    buildAbsoluteUrl('/services/ac-heating-repair-denver'),
    'https://ironworksauto.example/services/ac-heating-repair-denver'
  );
});

test('sitemap.xml includes homepage and every dedicated service page path', () => {
  const sitemap = fs.readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8');
  assert.ok(sitemap.includes('https://ironworksauto.example/'));
  for (const page of SERVICE_PAGES) {
    assert.ok(sitemap.includes(buildAbsoluteUrl(page.path)), `Missing ${page.path} in sitemap.xml`);
  }
});
