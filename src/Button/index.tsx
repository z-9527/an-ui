import React from 'react'
import classNames from 'classnames'
import './index.less'

export interface ButtonProps {
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  size?: 'large' | 'middle' | 'small'
  disabled?: boolean
  loading?: boolean
  children?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

const Button: React.FC<ButtonProps> = (props) => {
  const {
    type = 'default',
    size = 'middle',
    disabled = false,
    loading = false,
    children,
    onClick,
    ...rest
  } = props

  const classes = classNames('btn', {
    [`btn-${type}`]: type,
    [`btn-${size}`]: size,
    'btn-disabled': disabled,
    'btn-loading': loading
  })

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return
    onClick?.(e)
  }

  return (
    <button className={classes} onClick={handleClick} {...rest}>
      {loading && <span className="btn-loading-icon" />}
      {children}
    </button>
  )
}

export default Button