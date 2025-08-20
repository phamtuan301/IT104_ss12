import { Component } from 'react'

export default class UserInfo extends Component {
  render() {
    return (
      <div>
        <h2>Thong tin ca nhan</h2>
        <ul>
            <li>Ho va ten: {user.name}</li>
            <li>Gioi tinh: {user.gender}</li>
            <li>Ngay sinh: {user.birth}</li>
            <li>Email: {user.email}</li>
            <li>Dia chi: {user.address}</li>
        </ul>
      </div>
    )
  }
}
const user = {
        name: 'Nguyen Van A',
        gender: 'Nam',
        birth: '06/03/2024',
        email: 'nva@gmail.com',
        address: 'Thanh Xuan, Ha Noi',
    }