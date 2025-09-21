import { useCallback, useMemo } from 'react'
import { Descriptions, Button, Modal } from 'antd'
import esES from '../es_ES.json'

export default function BuyProductDescriptionModal({ visible, product, onClose }) {
  
  const handleCancelModal = useCallback(() => {
    if (typeof onClose === 'function') {
      onClose()
    }
  }, [onClose])

  const handleChangeDescription = useCallback(() => {
    console.log('Onchange description')
  }, [])

  const handleChangePayType = useCallback(() => {
    console.log('Onchange payment type')
  }, [])

  // Memoizar el footer del modal para evitar re-renders
  const modalFooter = useMemo(() => [
    <Button key="ok" onClick={handleCancelModal}>
      {esES.BUY.OK}
    </Button>
  ], [handleCancelModal])

  // Memoizar el contenido del modal cuando hay producto
  const modalContent = useMemo(() => {
    if (!product) return null

    return (
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label={esES.BUY.PRODUCT.NAME}>
          {product.name}
        </Descriptions.Item>
        <Descriptions.Item label={esES.BUY.PRODUCT.ACTIVE}>
          {product.active}
        </Descriptions.Item>
        <Descriptions.Item label={esES.BUY.PRODUCT.DESCRIPTION}>
          {product.description}
        </Descriptions.Item>
      </Descriptions>
    )
  }, [product])

  return (
    <Modal
      title={esES.BUY.PRODUCT.TITLE}
      open={visible}
      destroyOnClose
      onCancel={handleCancelModal}
      footer={modalFooter}
    >
      {modalContent}
    </Modal>
  )
}