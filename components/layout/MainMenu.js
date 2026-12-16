import React from "react";
import Menu from "../molecules/Menu";
import styled from "styled-components";

const MenuBlock = styled.div`
    padding: ${(props) => props.theme.baseUnit2};
    position: absolute;
    right: 0;
    top: 0;
    z-index:20;
`;

class MainMenu extends React.Component {
  constructor() {
    super();
    this.handleMenuOpen = this.handleMenuOpen.bind(this);
  }

  handleMenuOpen(e) {
    event.preventDefault();
    this.props.nuevafuncion();
  }

  render() {
    return (
      <MenuBlock>
        <Menu
          open={this.props.open}
          handleMenuClick={this.handleMenuOpen}
        />
      </MenuBlock>
    );
  }
}

export default MainMenu;
