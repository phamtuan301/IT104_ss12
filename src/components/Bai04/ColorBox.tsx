import { Component } from 'react'

export default class ColorBox extends Component {
  render() {
    return (
      <div>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
            <div style={{ width: 200, height: 200, backgroundColor: 'red', color: 'white', textAlign: 'center' }}>Box</div>
            <div style={{ width: 200, height: 200, backgroundColor: 'blue' , color: 'white', textAlign: 'center'}}>Box</div>
            <div style={{ width: 200, height: 200, backgroundColor: 'green', color: 'white', textAlign: 'center' }}>Box</div>
        </div>
        
      </div>
    )
  }
}
