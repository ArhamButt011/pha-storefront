// One renderable photo: the server's srcset and size, when it has them.
export interface ImageSource {
  src: string;
  srcSet?: string;
  width?: number;
  height?: number;
  alt?: string;
}
