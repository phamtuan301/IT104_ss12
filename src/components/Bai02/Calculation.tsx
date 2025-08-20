import { Component } from 'react'

export default class Calculation extends Component {
  render() {
    const num1 = 10;
    const num2 = 5;
    const add = () => num1 + num2;
    const subtract = () => num1 - num2;
    const multiply = () => num1 * num2;
    const divide = () => num1 / num2;

    return (
      <div>
        <h2>Danh sach ket qua</h2>
        <ul>
            <li>{num1} + {num2} = {add()}</li>
            <li>{num1} - {num2} = {subtract()}</li>
            <li>{num1} * {num2} = {multiply()}</li>
            <li>{num1} / {num2} = {divide()}</li>
        </ul>
      </div>
    )
  }
}
