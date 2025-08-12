import { Box, SimpleGrid, Container } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import CardComponent from "./components/CardComponent";

function App() {
  return (
    <Box bg="gray.100" minH="100vh">
      <Navbar />
      <Container maxW="container.xl" py={10}>
        <SimpleGrid columns={[1, 2, 3]} spacing={6}>
          <CardComponent
            title="Card 1"
            img="https://via.placeholder.com/150"
            desc="This is card one description."
          />
          <CardComponent
            title="Card 2"
            img="https://via.placeholder.com/150"
            desc="This is card two description."
          />
          <CardComponent
            title="Card 3"
            img="https://via.placeholder.com/150"
            desc="This is card three description."
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default App;
