import React from 'react'
import Table from '../../Common/Table'

const EditProducts = () => {
  return (
    <section className='align-center myorder_page'>
        <Table headings={['ProductID', 'Title', 'Total', 'Status']}>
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

export default EditProducts
