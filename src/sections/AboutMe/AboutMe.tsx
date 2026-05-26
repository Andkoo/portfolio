import { Box, Container, Text } from '~/components/ui'

function AboutMe() {
  return (
    <Box className="bg-foreground h-svh">
      <Container className="py-20">
        <Box className="gap-4">
          <Text variant="bodyLarge" className="text-background">
            Creative Developer
          </Text>
          <Text variant="heading1" className="text-background text-9xl">
            Andrej
            <br />
            Mikulička
          </Text>
        </Box>
      </Container>
    </Box>
  )
}

export default AboutMe
