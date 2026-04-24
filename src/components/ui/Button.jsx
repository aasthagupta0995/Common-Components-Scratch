
const themeSet = {
  primary: 'bg-blue-500 hover:bg-blue-600 text-white',
  secondary: 'bg-gray-500 hover:bg-gray-600 text-white',
  success: 'bg-green-500 hover:bg-green-600 text-white',
  danger: 'bg-red-500 hover:bg-red-600 text-white',
}
 const sizeSet = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
}

const Button = ({children, theme = 'primary', size = 'medium' , onClick =()=>{null}}) => {
  return (
    <button onClick={onClick} className={`${themeSet[theme]} ${sizeSet[size]} px-4 py-2 rounded shadow-md transition-colors duration-200 cursor-pointer font-semibold`}>
      {children}
    </button>
  )
}

export default Button