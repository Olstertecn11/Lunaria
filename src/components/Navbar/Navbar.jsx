import React from 'react';
import { Box, Flex, Text, Icon, Link, IconButton, Menu, MenuButton, MenuList, MenuItem } from '@chakra-ui/react';
import { FaShoppingCart } from 'react-icons/fa';  // Icono de carrito de compras
import { MdArrowDropDown } from 'react-icons/md'; // Para el ícono de dropdown

const Navbar = () => {
  return (
    <Box as="nav" bg="white" h="10vh" w="100%" pt="1rem">
      <Flex justify="space-between" align="center" px="2rem">
        {/* Título */}
        <Text fontSize="2vw" fontWeight="bold" color="#F3698A">
          Lunaria
        </Text>

        {/* Links de navegación */}
        <Flex justify="center" align="center" flex="1" ml="2rem">
          <Link href="#" fontSize="1.1rem" fontWeight="semibold" color="#f3698a" mx="1rem">Anticonceptivos</Link>
          <Link href="#" fontSize="1.1rem" fontWeight="semibold" color="#f3698a" mx="1rem">Pruebas de embarazo</Link>
          <Link href="#" fontSize="1.1rem" fontWeight="semibold" color="#f3698a" mx="1rem">Pastilla de emergencia</Link>

          {/* Menú desplegable de productos íntimos */}
          <Menu>
            <MenuButton
              as={Link}
              fontSize="1.1rem"
              fontWeight="semibold"
              color="#f3698a"
              mx="1rem"
            >
              Productos íntimos
              <Icon as={MdArrowDropDown} ml="0.2rem" />
            </MenuButton>
            <MenuList>
              <MenuItem>Toallas sanitarias</MenuItem>
              <MenuItem>Tampones</MenuItem>
              <MenuItem>Pañuelos húmedos</MenuItem>
              <MenuItem>Protector diario</MenuItem>
              <MenuItem>Desinfectante íntimo</MenuItem>
              <MenuItem>Toallitas de emergencia</MenuItem>
            </MenuList>
          </Menu>
        </Flex>

        {/* Icono del carrito de compras */}
        <Icon as={FaShoppingCart} color={'#f3698a'} fontSize={'1.6rem'} _hover={{ color: '#ff98b0', cursor: 'pointer' }} />
      </Flex>
    </Box>
  );
};

export default Navbar;
