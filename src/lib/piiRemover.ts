import nlp from "compromise";

interface CompromiseEntity {
  text: string;
  normal: string;
  tags: string[];
}

export class PIIRemover {
  // Combined regex pattern for faster matching
  private combinedPattern = new RegExp(
    [
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/, // email
      /(\+\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}/, // phone
      /https?:\/\/[^\s]+|www\.[^\s]+|\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/, // url
    ]
      .map((pattern) => pattern.source)
      .join("|"),
    "g"
  );

  async removePII(text: string): Promise<string> {
    // Single NLP pass
    const doc = nlp(text);

    // Collect all entities in one go
    const entities = [
      ...doc.people().json(),
      ...doc.places().json(),
      ...doc.organizations().json(),
    ];

    // Create a map of replacements for single pass
    const replacements = new Map<string, string>();

    // Add regex matches
    let match;
    while ((match = this.combinedPattern.exec(text)) !== null) {
      replacements.set(match[0], "");
    }

    // Add NLP entities
    entities.forEach((entity: CompromiseEntity) => {
      replacements.set(entity.text, "");
    });

    // Single replacement pass
    let cleanedText = text;
    replacements.forEach((replacement, original) => {
      cleanedText = cleanedText.replace(original, replacement);
    });

    // Final normalization
    return nlp(cleanedText).normalize().trim().text();
  }
}
