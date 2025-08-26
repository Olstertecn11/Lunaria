import { Flex, Box, Text, Image } from "@chakra-ui/react"


export default function Home() {
  return (
    <div>
      <Flex direction="column" align="center" justify="center" minHeight="100vh" >
        <Box p={8} rounded="md" shadow="md" bg='#ffffff52' backdropFilter={'blur(10px)'} >
          <Text fontSize="2xl" fontWeight="bold" mb={4}>
            Quitate la duda
          </Text>
          <Image src="https://walmartgt.vtexassets.com/arquivos/ids/356311/Prueba-De-Embarazo-Test-Ghl-Inte-B-B-1-Unidad-3-56971.jpg?v=638170942939430000"
            w='20rem'
          />
          <Text fontSize="md" color="gray.250" mt={2}>
            Hazte la prueba de embarazo en casa de forma rápida y sencilla.
          </Text>
        </Box>
      </Flex>
    </div>
  )
}
