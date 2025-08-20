import  { Component } from 'react'
import Header from './Header'
import Menu from './Menu'
import Main from './Main'
import Footer from './Footer'
export default class AdminIndex extends Component {
  render() {
    return (
      <div>
        <Header />
        <div style={{ display: 'flex' }}>
          <Menu />
          <Main />
        </div>
        <Footer />
      </div>
    )
  }
}
