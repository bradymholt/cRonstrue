export class StringUtilities {
  /**
   * Takes a string with '%s' placeholders and replaces them with provided values.
   * Works like sprintf in C or string.Format in C#.
   * '%1$s', '%2$s' pick a value by its position, for a locale which needs the values in another order.
   * @static
   * @param {string} template - The string template with enclosed %s replacements
   * @param {...string[]} values - The ordered replacement text
   * @returns {string}
   */
  static format(template: string, ...values: string[]): string {
    let next = 0;
    return template.replace(/%(?:(\d+)\$)?s/g, (_placeholder: string, position?: string): string => {
      return values[position ? parseInt(position) - 1 : next++];
    });
  }

  /**
   *
   * Given a string and an array of search strings, determines if the string
   * contains any value from the array.
   * @static
   * @param {string} text - The string to search
   * @param {string[]} searchStrings - The array of values to search for
   * @returns {boolean}
   */
  static containsAny(text: string, searchStrings: string[]): boolean {
    return searchStrings.some((c) => {
      return text.indexOf(c) > -1;
    });
  }
}
