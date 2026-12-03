/** The parts of an Apple Music song resource the now-playing pill reads. */
export interface Song {
  id: string;
  attributes: {
    name: string;
    artistName: string;
    url: string;
    /** `url` is a template with {w} and {h} placeholders */
    artwork: { url: string };
  };
}
