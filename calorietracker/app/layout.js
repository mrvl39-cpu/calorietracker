export const metadata = {
  title: 'CalorieTracker',
  description: 'Mijn calorietracker',
}

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body style={{margin:0,fontFamily:'Arial, sans-serif',background:'#f3f4f6'}}>
        {children}
      </body>
    </html>
  )
}
