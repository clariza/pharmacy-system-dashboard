import { useEffect, useContext, useCallback, useMemo } from 'react'
import { InputNumber, Descriptions, Alert } from 'antd'
import { thousands_separators } from '../../common/r-util'
import BuyContext from '../buy-products-context'
import './buy-products-discount.css'

export default function BuyProductDiscount(props) {
  const { buyData, updateBuyData } = useContext(BuyContext)

  // Memoizar el precio inicial para evitar cálculos innecesarios
  const initialPrice = useMemo(() => {
    return !isNaN(props.price) ? parseFloat(props.price) : 0
  }, [props.price])

  useEffect(() => {
    const totalFinal = initialPrice - (buyData.discountCash || 0)
    
    updateBuyData({
      totalPrice: initialPrice,
      finalPrice: totalFinal
    })
  }, [initialPrice, buyData.discountCash, updateBuyData])

  const handleDiscountPercentageChange = useCallback((value) => {
    const discount = value || 0
    const discountCash = (initialPrice * (discount / 100)).toFixed(2)
    const finalPrice = initialPrice - parseFloat(discountCash)

    updateBuyData({
      discountPercentage: discount,
      discountCash: parseFloat(discountCash),
      totalPrice: initialPrice,
      finalPrice: finalPrice
    })
  }, [initialPrice, updateBuyData])

  const handleDiscountCashChange = useCallback((value) => {
    const cashDiscount = value || 0
    const discountPercentage = initialPrice > 0 
      ? (cashDiscount / initialPrice * 100).toFixed(2) 
      : 0
    const finalPrice = initialPrice - cashDiscount

    updateBuyData({
      discountCash: cashDiscount,
      discountPercentage: parseFloat(discountPercentage),
      totalPrice: initialPrice,
      finalPrice: finalPrice
    })
  }, [initialPrice, updateBuyData])

  // Memoizar valores calculados para mejor rendimiento
  const displayValues = useMemo(() => ({
    totalPrice: buyData.totalPrice || 0,
    discountPercentage: parseFloat(buyData.discountPercentage || 0),
    discountCash: parseFloat(buyData.discountCash || 0),
    finalPrice: buyData.finalPrice || 0
  }), [buyData])

  const formattedFinalPrice = useMemo(() => 
    `${thousands_separators(displayValues.finalPrice)} Bs.`
  , [displayValues.finalPrice])

  return (
    <Descriptions 
      bordered 
      column={3} 
      size="small" 
      className="description-container"
    >
      <Descriptions.Item label="Precio">
        <InputNumber
          size="large"
          className="description-large-number"
          min={0}
          max={10000000}
          value={displayValues.totalPrice}
          readOnly
        />
      </Descriptions.Item>

      <Descriptions.Item label="Desc. %">
        <InputNumber
          size="large"
          className="description-large-number"
          onChange={handleDiscountPercentageChange}
          min={0}
          max={100}
          value={displayValues.discountPercentage}
          formatter={(value) => `${value}%`}
          parser={(value) => value?.replace('%', '')}
        />
      </Descriptions.Item>

      <Descriptions.Item label="Desc. Bs">
        <InputNumber
          size="large"
          className="description-large-number"
          onChange={handleDiscountCashChange}
          min={0}
          max={10000000}
          value={displayValues.discountCash}
          formatter={(value) => `${value} Bs`}
          parser={(value) => value?.replace(' Bs', '')}
        />
      </Descriptions.Item>

      <Descriptions.Item label="TOTAL">
        <Alert
          message={formattedFinalPrice}
          description="Precio final sujeto a descuentos."
          type="success"
          showIcon
        />
      </Descriptions.Item>
    </Descriptions>
  )
}