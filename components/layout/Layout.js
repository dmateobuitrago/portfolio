import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Column from "./Column";
import styled from "styled-components";

const StyledLayout = styled.div`
  background: ${props => props.theme.secondary};
`;

const Content = styled.div`
  position: relative;
`;

class Layout extends React.Component {
  constructor() {
    super();
    this.handleMenuOpen = this.handleMenuOpen.bind(this);
  }

  state = {
    menuOpen: false
  };

  handleMenuOpen(e) {
    event.preventDefault();
    this.setState({ menuOpen: !this.state.menuOpen });
  }

  render() {
    const { home, children } = this.props;

    return (
      <StyledLayout>
        <Column wide={home}>
          <Header isHome={home} />
        </Column>
        <Content>
          <Column wide={home}>{children}</Column>
        </Content>
        <Column wide={home}>
          <Footer />
        </Column>
      </StyledLayout>
    );
  }
}

export default Layout;
