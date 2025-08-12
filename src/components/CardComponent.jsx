import { Box, Image, Text, Heading } from "@chakra-ui/react";

function CardComponent({ title, img, desc }) {
  return (
    <Box
      maxW="sm"
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="md"
      p={4}
      bg="white"
      _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
    >
      <Heading size="md" mb={3} textAlign="center" color="teal.500">
        {title}
      </Heading>
      <Image src={img} alt="Card Image" mx="auto" borderRadius="md" />
      <Text mt={3} textAlign="center" color="gray.600">
        {desc}
      </Text>
    </Box>
  );
}

export default CardComponent;
