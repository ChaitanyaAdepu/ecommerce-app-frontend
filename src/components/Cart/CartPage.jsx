import React, { useState } from 'react';
import './CartPage.css';
import user from '../../assets/user.webp';
import remove from '../../assets/remove.png';
import Table from '../Common/Table';
import QuantityInput from '../SingleProduct/QuantityInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

const CartPage = () => {
  const [voucher, setVoucher] = useState('');
  const [price, setPrice] = useState('999')
  const [showApplyVoucher, setShowApplyVoucher] = useState(true)

  const applyVoucher = () => {
    console.log('hello ' + voucher);
    if (voucher==="BIG50") {
        console.log("discount applied");
        setPrice(price - 50)
        setShowApplyVoucher(false)
    }
    // You can add further logic here like applying discounts etc.
  };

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
            <td className='align-center table_quantity_input'>
              <QuantityInput />
            </td>
            <td>$999</td>
            <td>
              <img src={remove} alt="cart remove" className="cart_remove_icon" />
            </td>
          </tr>
        </tbody>
      </Table>

      <table className="cart_bill">
        <tbody>
          <tr>
            <td>Subtotal</td>
            <td>$999</td>
          </tr>
          <tr>
            <td>Shipping charges</td>
            <td>$5</td>
          </tr>
          <tr className='cart_bill_final'>
            <td>Total</td>
                <td>$ {price}</td>
          </tr>
        </tbody>
      </table>

      <div className='apply_voucher'>
        <h3>Apply Voucher</h3>
        <input
          type="text"
          className='form_text_input'
          placeholder='Enter Voucher'
         
          value={voucher}
          onChange={(e) => setVoucher(e.target.value)}
        />
        {showApplyVoucher && <button
          className='search_button checkout_button'
          onClick={applyVoucher}>
          Apply
        </button>
        }
      </div>
      { !showApplyVoucher &&
        <div>
          <FontAwesomeIcon icon={faCheck} />
          <p>Voucher Applied</p>
        </div>
      }
      <button
        className='search_button checkout_button'
      >
        Checkout
      </button>
    </section>
  );
};

export default CartPage;
