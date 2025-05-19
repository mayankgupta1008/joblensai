import nlp from "compromise";

interface CompromiseEntity {
  text: string;
  normal: string;
  tags: string[];
}

export class PIIRemover {
  private emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  private phonePattern = /(\+\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}/g;
  private urlPattern =
    /https?:\/\/[^\s]+|www\.[^\s]+|\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;

  async removePII(text: string): Promise<string> {
    let cleanedText = text
      .replace(this.emailPattern, "")
      .replace(this.phonePattern, "")
      .replace(this.urlPattern, "");

    // Use compromise for better entity recognition
    const doc = nlp(cleanedText);

    // Get all people names as an array
    const people = doc.people().json();
    people.forEach((person: CompromiseEntity) => {
      cleanedText = cleanedText.replace(person.text, "");
    });

    // Similarly for places and organizations
    const places = doc.places().json();
    places.forEach((place: CompromiseEntity) => {
      cleanedText = cleanedText.replace(place.text, "");
    });

    const organizations = doc.organizations().json();
    organizations.forEach((org: CompromiseEntity) => {
      cleanedText = cleanedText.replace(org.text, "");
    });

    // Clean up any extra spaces created by removals
    return cleanedText.replace(/\s+/g, " ").trim();
  }
}
