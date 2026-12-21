// #region String
/**
 * Removes a matching pair of double quotes surrounding a string.
 *
 * Only removes the first and last character when the value starts
 * and ends with a double quote (`"`). Otherwise, the value is returned
 * unchanged.
 * - - - -
 * @param {string} value The string from which surrounding double quotes should be removed.
 * @returns {string}
 */
export const stripSurroundingQuotes = (value: string): string => {
	if (value.startsWith('"')) value = value.slice(1)
	if (value.endsWith('"')) value = value.slice(0, -1)

	return value
}

/**
 * Replaces `{{key}}` placeholders in a string with values from an object.
 *
 * Placeholders are matched using the corresponding object key. Values are
 * converted to strings before replacement.
 * - - - -
 * @param {string} text The string containing `{{key}}` placeholders to interpolate.
 * @param {Record<string, string | number | boolean>} [values] `OPTIONAL` An optional object containing placeholder names and their values.
 * @returns {string}
 *
 * @example
 * interpolateStr('Hello, {{name}}!', { name: 'John' })
 * // 'Hello, John!'
 *
 * @example
 * interpolateStr('{{count}} items, enabled: {{enabled}}', {
 *   count: 5,
 *   enabled: true,
 * })
 * // '5 items, enabled: true'
 */
export const interpolateStr = (text: string, values?: Record<string, string | number | boolean>): string => {
	if (!values) return text
	for (const key of Object.keys(values)) {
		const val = values[key as keyof typeof values] ?? key
		text = text.replaceAll(`{{${key}}}`, val.toString())
	}

	return text
}

/**
 * Escapes regular expression special characters in a string.
 *
 * This prevents characters provided by the user from being interpreted
 * as regular expression syntax when the resulting string is used to
 * construct a `RegExp`.
 * - - - -
 * @param {string} value The string to escape.
 * @returns {string}
 */
export const escapeRegex = (value: string): string => {
	return value
		.trim()
		.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
		.replace(/\s+/g, '\\s+')
}

/**
 * Normalizes a string for case-insensitive and diacritic-insensitive searching and returns it without diacritics and in lowercase.
 *
 * The string is decomposed using Unicode NFD normalization, diacritic
 * characters are removed, and the result is converted to lowercase.
 * - - - -
 * @param {string} value The string to normalize.
 * @returns {string}
 *
 * @example
 * normalizeSearch('João') // 'joao'
 * normalizeSearch('Beyoncé') // 'beyonce'
 * normalizeSearch('Café') // 'cafe'
 */
export const normalizeStr = (value: string): string => {
	return value
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
}
