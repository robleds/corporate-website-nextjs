import NextImage, { ImageProps as NextImageProps } from "next/image";

import { Box, BoxProps } from "@chakra-ui/react";

export type ImageProps = Required<
  Pick<NextImageProps, "src" | "alt" | "objectFit">
> &
  Pick<NextImageProps, "objectPosition" | "priority"> &
  Required<Pick<BoxProps, "w" | "h">> &
  Omit<BoxProps, "w" | "h" | "objectFit">;

const Image = ({
  src,
  alt,
  w,
  h,
  priority,
  objectFit,
  objectPosition,
  ...boxProps
}: ImageProps) => {
  return (
    <Box pos="relative" w={w} h={h} {...boxProps}>
      <NextImage
        src={src}
        alt={alt}
        layout="fill"
        priority={priority}
        objectPosition={objectPosition}
        objectFit={objectFit}
      />
    </Box>
  );
};

export default Image;
