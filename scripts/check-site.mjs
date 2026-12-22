// Self-check of the built page: required content present, private data absent.
// Private data is matched by pattern so this public file never holds the real values.
// shortcut: only the HTML is scanned, not the resume PDF; re-check any new PDF by hand before publishing it.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const forbiddenPatterns = [
	[/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b/, 'phone number'],
	[/tel:/i, 'phone link'],
	[/@icloud\.com/i, 'personal email'],
	[/\b[A-Z]{2} \d{5}\b/, 'state + ZIP (home address)'],
];

export function forbiddenFound(html) {
	return forbiddenPatterns.filter(([re]) => re.test(html)).map(([, label]) => label);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	// The detector must catch a fake address line before we trust it on the real page.
	assert.deepEqual(forbiddenFound('Anytown, VA 20000 • 555-010-0100 • a@icloud.com'), [
		'phone number',
		'personal email',
		'state + ZIP (home address)',
	]);

	const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
	const required = [
		'Austin Ashe',
		'IT student and Security+ certified developer building secure apps people actually use',
		'mailto:austinashe.tech@gmail.com',
		'github.com/AAshe1224',
		'linkedin.com/in/austin-ashe-7b1a99294',
		'apps.apple.com/us/app/wingman-sober-rides/id6757724996',
		'aashe1224.github.io/riderview-site/',
		'github.com/LabLens-JMU/Frontend',
		'SY0-701',
		"President's List",
		"Dean's List",
		'https://aashe1224.github.io/og.png',
		'href="/Austin_Ashe_Resume.pdf"',
		'rel="noopener"',
		...['projects', 'experience', 'skills', 'education', 'certifications', 'contact'].map((id) => `id="${id}"`),
		'Wingman', 'Spotlight', 'LabLens', 'CPA',
	];
	for (const s of required) assert.ok(html.includes(s), `missing: ${s}`);
	assert.deepEqual(forbiddenFound(html), [], 'private data on the page');

	console.log('site check passed');
}
