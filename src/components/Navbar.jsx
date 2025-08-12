import { Box, Flex, Heading, Button, Spacer } from "@chakra-ui/react";

function Navbar() {
  return (
    <Flex
      p={4}
      bg="teal.500"
      color="white"
      direction={["column", "row"]} // mobile -> column, desktop -> row
      align="center"
    >
      <Heading size="md">My Responsive UI</Heading>
      <Spacer />
      <Flex gap={4} mt={[2, 0]}>
        <Button colorScheme="teal" variant="outline" size="sm">
          Home
        </Button>
        <Button colorScheme="teal" variant="outline" size="sm">
          About
        </Button>
        <Button colorScheme="teal" variant="outline" size="sm">
          Contact
        </Button>
      </Flex>
    </Flex>
  );
}

export default Navbar;
