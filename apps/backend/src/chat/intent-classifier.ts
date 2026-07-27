export type Intention = 'greeting' | 'out_of_scope' | 'definition_request' | 'municipal_query';

const GREETINGS = ['hola', 'buenos dias', 'buen dia', 'buenas tardes', 'buenas noches', 'que tal', 'saludos', 'hello', 'hi', 'hey'];
const REJECTION_TERMS = ['cedula', 'cédula', 'pasaporte', 'matricula vehicular', 'matrícula vehicular', 'registro civil', 'licencia de conducir', 'hackeo', 'hackear', 'cuenta', 'fraude', 'estafa', 'denuncia', 'denunciar'];

export class IntentClassifier {
  classify(normalizedText: string): Intention {
    if (!normalizedText) return 'municipal_query';
    if (GREETINGS.some((g) => normalizedText === this.normalize(g))) return 'greeting';
    if (REJECTION_TERMS.some((t) => normalizedText.includes(this.normalize(t)))) return 'out_of_scope';
    if (this.isDefinitionQuery(normalizedText)) return 'definition_request';
    return 'municipal_query';
  }

  extractSearchTerm(normalizedText: string): string | null {
    const withoutPrefix = normalizedText
      .replace(/^(?:que\s+es\s+(?:un\s+|una\s+)?|defina\s+|definicion\s+de\s+|explica\s+|expliqueme\s+|en\s+que\s+consiste\s+el\s+|en\s+que\s+consiste\s+la\s+|en\s+que\s+consiste\s+un\s+|en\s+que\s+consiste\s+una\s+)/, '')
      .trim();
    return withoutPrefix || null;
  }

  private isDefinitionQuery(normalizedText: string): boolean {
    return /^(?:que\s+es|defina|definicion\s+de|explica|expliqueme|en\s+que\s+consiste)/.test(normalizedText);
  }

  normalize(value: string): string {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
