import React from 'react'
import './CartPage.css'
import user from '../../assets/user.webp'
import remove from '../../assets/remove.png'
import Table from '../Common/Table'
import QuantityInput from '../SingleProduct/QuantityInput'

const CartPage = () => {
  return (
    <section className='align-center cart_page'>
        <div className="align-center user_info">
            <img src={user} alt="user profile" className="src" />
            <div>
                <p className="user_name">Chaitanya</p>
                <p className="user_email">ch@gmail.com</p>
            </div>
        </div>
        <Table headings={['Item', 'Price', 'Quantity', 'Total', 'Remove']}>
            <tbody>
                <tr>
                    <td>iPhone</td>
                    <td>$999</td>
                    <td className='align-center table_quantity_input'> <QuantityInput /></td>
                    <td>$999</td>
                    <td> <img src={remove} alt="cart remove" className="cart_remove_icon" /> </td>
                </tr>
            </tbody>
        </Table>
        <table className="cart_bill">
            <tbody>
                <tr>
                    <td>subtotal</td>
                    <td>$999</td>
                </tr>
                <tr>
                    <td>Shipping charges</td>
                    <td>$5</td>
                </tr>
                <tr className='cart_bill_final'>
                    <td>Total</td>
                    <td>$1004</td>
                </tr>
            </tbody>
        </table>

        <button className='search_button checkout_button'>Checkout</button>

    </section>
  )
}

export default CartPage
