import React, { useState, useEffect } from 'react';
import './CartPage.css';
import user from '../../assets/user.webp';
import remove from '../../assets/remove.png';
import Table from '../Common/Table';
import QuantityInput from '../SingleProduct/QuantityInput';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import useData from '../../hooks/useData';

const CartPage = () => {
  const [voucher, setVoucher] = useState('');
  const [price, setPrice] = useState(0);
  const [showApplyVoucher, setShowApplyVoucher] = useState(true);

  const { data, error, isLoading } = useData("/order/cart");

  // To calculate the total price of all items
  useEffect(() => {
    if (data && data.length > 0) {
      let total = 0;
      data.forEach(item => {
        total += item.productDtls.price * item.quantity;
      });
      setPrice(total); // Set total price for cart
    }
  }, [data]);

  const applyVoucher = () => {
    console.log('Voucher applied: ' + voucher);
    if (voucher === "BIG50") {
      console.log("Discount applied");
      setPrice(prevPrice => prevPrice - 50);
      setShowApplyVoucher(false);
    }
    // You can add further logic here like applying discounts, etc.
  };

  return (
    <section className='align-center cart_page'>
     

      <Table headings={['Item', 'Price', 'Quantity', 'Total', 'Remove']}>
        <tbody>
          {data?.map((item) => (
            <tr key={item.productId}>
              <td>{item.productDtls.productName}</td>
              <td>${item.productDtls.price}</td>
              <td className='align-center table_quantity_input'>
                <QuantityInput quantity={item.quantity} /> {/* Adjust quantity here if needed */}
              </td>
              <td>${item.productDtls.price * item.quantity}</td> {/* Calculate total */}
              <td>
                <img src={remove} alt="cart remove" className="cart_remove_icon" />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <table className="cart_bill">
        <tbody>
          <tr>
            <td>Subtotal</td>
            <td>${price}</td> {/* Total price */}
          </tr>
          <tr>
            <td>Shipping charges</td>
            <td>$5</td> {/* Example static shipping charge */}
          </tr>
          <tr className='cart_bill_final'>
            <td>Total</td>
            <td>${price + 5}</td> {/* Total price + shipping */}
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
        {showApplyVoucher && (
          <button
            className='search_button checkout_button'
            onClick={applyVoucher}>
            Apply
          </button>
        )}
      </div>

      {!showApplyVoucher && (
        <div>
          <FontAwesomeIcon icon={faCheck} />
          <p>Voucher Applied</p>
        </div>
      )}

      <button
        className='search_button checkout_button'>
        Checkout
      </button>
    </section>
  );
};

export default CartPage;
