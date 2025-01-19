import React from 'react'
import './MyOrders.css'
import Table from '../Common/Table'

const MyOrders = () => {
  return (
    <section className='align-center myorder_page'>
        <Table headings={['Order', 'Products', 'Total', 'Status']}>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>iPhone,Powerbbank</td>
                    <td>$1290</td>
                    <td>Shipped</td>
                </tr>
            </tbody>
        </Table>
    </section>
  )
}

export default MyOrders
