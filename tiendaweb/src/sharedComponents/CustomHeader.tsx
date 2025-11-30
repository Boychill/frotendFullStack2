interface Props {
  title: string;
  text?: string;
}

export const CustomHeader = ({ title, text }: Props) => {
return (
  <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      margin: '20px 0 10px 0' // Márgenes reducidos (Arriba 20px, Abajo 10px)
  }}>
      <h1 style={{ margin: 0 }}>{ title }</h1>
      {text && <p style={{ margin: '5px 0 0 0', color: '#a1a1aa' }}>{ text }</p>}
  </div>
)
}