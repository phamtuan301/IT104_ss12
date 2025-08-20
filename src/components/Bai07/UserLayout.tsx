import  { Component } from 'react'
import Header from './Header'
import Article from './Article'
import Main from './Main'
import Footer from './Footer'
import Menu from './Menu'
import Cart from './Cart'
import Navigation from './Navigation'
export default class UserLayout extends Component {
  render() {
    return (
      <div>
        <Header/>
        <Navigation />
        <div style={{ display: 'flex' }}>
          <Menu />
          <Main />
          <Article />
        </div>
        <Footer />
      </div>
    )
  }
}
