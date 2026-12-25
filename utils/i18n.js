
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import i18next, { getFixedT } from 'i18next';
import backend from 'i18next-fs-backend';

// Recréation de __dirname pour ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const localesPath = join(__dirname, '../locales');

// Initialisation i18next
await i18next.use(backend).init({
	// debug: true,
	initImmediate: false,
	preload: readdirSync(localesPath, { withFileTypes: true })
		.filter(entry => entry.isDirectory())
		.map(entry => entry.name),
	fallbackLng: 'en',
	lng: 'en',
	backend: {
		loadPath: join(localesPath, '{{lng}}/{{ns}}.json'),
	},
});

// Export de la fonction de traduction
export default (lng) => getFixedT(lng);
