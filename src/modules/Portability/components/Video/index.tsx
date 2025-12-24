import { AspectRatio, ResponsiveValue } from "@chakra-ui/react";

interface VideoProps {
  display: ResponsiveValue<"none" | "block">;
}

const Video = ({ display }: VideoProps) => {
  return (
    <AspectRatio display={display} w="100%" ratio={16 / 9}>
      <video autoPlay muted controls loop>
        <source src="https://site-institucional-bucket.s3.amazonaws.com/Sol+-+O+Caminho+Da+Sua+Energia.m4v" />
        Your browser does not support the video tag.
      </video>
    </AspectRatio>
  );
};

export default Video;
