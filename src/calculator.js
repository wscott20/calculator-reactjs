window.ans = localStorage.ans || 0
let output,calculatorType
let insertionPoint=0
window.x=''
window.abs=Math.abs
window.logBASE=(x,y)=>Math.log10(y)/Math.log10(x)
let screen,ctx
window.e=Math.E
window.addEventListener('beforeunload',()=>localStorage.setItem('addedKeyEvent','false'))
setTimeout(() => {
  output = document.getElementById('output')
}, 100)
function splitchunk(str,length) {
  let res = []
  for (let i = 0; i < str.length; i += length) {
    res.push(str.substring(i,Math.min(i+length,str.length)))
  }
  return res
}
function BasicCalculator(props) {
  calculatorType='basic'
  let buttons = [
    '√','ac','(',')','ce',
    '1/x','7','8','9','÷',
    '^','4','5','6','\xd7',
    'ans','1','2','3','-',
    'exp','0','.','=','+',
  ]
  return (
    <div id="basicCalculator" className="calculator">
      <div id='output'></div>
      <div id="buttons">{buttons.map(item=>(
        <Button btn={item} />
      ))}</div>
    </div>
  )
}
window.π=Math.PI
function factorial(n) {
  if(n<=1)return 1
  return n*factorial(n-1)
}
let shiftButtons
let [sin,cos,tan,log]=[Math.sin,Math.cos,Math.tan,Math.log10]
function ScientificCalculator(props) {
  calculatorType='scientific'
  let buttons = [
    'shift','log()','del','←','→',
    'exp','sin()','cos()','tan()','│x│',
    'x²','^','(',')','%',
    'd←→f','7','8','9','/',
    'π','4','5','6','*',
    'x!','1','2','3','-',
    'clear','0','.','enter','+',
  ]
  shiftButtons = [
    '','ln()','','','',
    '','sin⁻¹()','cos⁻¹()','tan⁻¹()','',
    '√','ˣ√y','','','',
    '','','','','',
    'e','','','','',
    '','','','','',
    '','','','ans','',
  ]
  return (
    <div id="scientificCalculator" className="calculator">
      <div id='output'></div>
      <div id="buttons">{buttons.map((item,index)=>(
        <Button btn={item} index={index} />
      ))}</div>
    </div>
  )
}
let currentScreen = 'main',alphaButtons
function GraphingCalculator(props) {
  calculatorType = 'graphing'
  let buttons = [
    'y=','graph','clrgph','↑','↓',
    'shift','menu','del','←','→',
    'alpha','x','π','`','`',
    'math','`','`','`','`',
    // '`','`','`','`','`',
    '`','sin()','cos()','tan()','^',
    'x²',',','(',')','/',
    'x⁻¹','7','8','9','*',
    'log()','4','5','6','-',
    'sto→','1','2','3','+',
    'clear','0','.','exp','enter',
  ]
  shiftButtons = [
    '','','','','',
    '','quit','','','',
    '','','','','',
    '','','','','',
    '','sin⁻¹()','cos⁻¹()','tan⁻¹()','',
    '','','[',']','',
    '','','','','',
    '','','','','',
    '','','','','',
    '','','','','ans',
  ]
  alphaButtons=[
    '','','','','',
    '','','','','',
    '','','','','',
    'a','b','c','','',
    'd','e','f','g','',
    'h','i','j','k','l',
    'n','n','o','p','q',
    'r','s','t','u','v',
    'w','x','y','z','"',
    '','','','','',
  ]
  return (
    <div id="graphingCalculator" className="calculator">
      <div id='output' style={{height:'180px'}}></div>
      <canvas id="graph" width={280} height={180}></canvas>
      <div id="buttons">{buttons.map((item,index)=>(
        <Button btn={item} index={index} />
      ))}</div>
    </div>
  )
}
function gcf(a,b){return b==0?a:gcf(b,a%b)}
function frac(dec){
  if(dec%1==0)return dec
  let int=Math.floor(dec)
  let numerator=parseInt(dec.toString().split('.')[1])
  let denominator = 10**String(numerator).length
  let reduce = gcf(numerator,denominator)
  numerator/=reduce
  denominator/=reduce
  if(int!=0)numerator+=int*denominator
  return numerator+'/'+denominator
}
window.frac=frac
let shift = false
function drawLine(ctx,x1,y1,x2,y2,color,width=1) {
  ctx.lineWidth = width
  ctx.strokeStyle = color
  ctx.beginPath()
  ctx.moveTo(x1,y1)
  ctx.lineTo(x2,y2)
  ctx.stroke()
  ctx.closePath()
}
function drawDot(ctx,x,y,color,radius=1) {
  ctx.beginPath()
  ctx.arc(x,y,radius,0,2*Math.PI)
  ctx.fillStyle=color
  ctx.fill()
  ctx.closePath()
}
function graph(ctx,equation) {
  let evaluate = equation.replaceAll(/y\d{0,2}=/g,'')
                          .replaceAll(/\dx/g,'$1'+'*x')
                          .replaceAll('^','**')
                          .replaceAll(/\-(x\*\*\d)/g,'-($1)')
  let x=0,y=0
  do {
      x-=1/10
      y = eval(evaluate)
  } while (x>=-28)
  while(x<=28){let x1=x,y1=y
  drawDot(ctx,(x*10)+140,180-((y*10)+90),'black')
  x+=1/10
  y = eval(evaluate)
  drawLine(ctx,(x*10)+140,180-((y*10)+90),(x1*10)+140,180-((y1*10)+90),'black',2)}
}
function clearGraph(ctx,screen) {
  ctx.clearRect(0,0,280,180)
  drawLine(ctx,screen.width/2,0,screen.width/2,screen.height,'black',2)
  drawLine(ctx,0,screen.height/2,screen.width,screen.height/2,'black',2)
  for (let i = 0; i <= screen.width; i++) {
    for (let j = 0; j <= screen.height; j++) {
        if(i%10==0&&j%10==0){
            drawDot(ctx,i,j,'black')
        }
    }
  }
}
let outputContent
let alpha = false
function buttonPress(props){
  let btn = props.btn
  if (btn=='alpha') {
    alpha = !alpha
    findButton('alpha').style.borderColor=alpha?'lime':'black'
  }
  if (btn == 'menu') {
    // haven't set up a menu screen yet
    return
  }
  if (btn == 'math') {
    currentScreen = 'math'
    outputContent = output.textContent
    output.innerText = `Math menu
    1:Dec->Frac
    2:abs()
    3:x³
    4:³√x
    5:ˣ√y
    6:logBASE`
    return
  }
  if (btn=='clrgph') {
    try {
      clearGraph(ctx,screen)
    } catch (error) {
      //
    }
    findButton('clear').click()
    document.getElementById('graph').style.display='none'
    return
  }
  if (btn == 'y=') {
    currentScreen = 'y='
    output.textContent = 'y1='
    insertionPoint = output.textContent.length
    return
  }
  if (btn == 'clear') {
    currentScreen = 'main'
    output.textContent = ''
    insertionPoint = 0
    return
  }
  if (btn == 'shift') {
    shift = !shift
    findButton('shift').style.borderColor=shift?'lime':'black'
    return
  }
  if (btn == 'del') {
    output.innerText = output.innerText.replaceAll('|','')
    output.innerText = output.innerText.slice(0,insertionPoint-1)+output.innerText.slice(insertionPoint)
    insertionPoint--
    return
  }
  if (btn == '→') {
    insertionPoint++
    if(insertionPoint>output.textContent.length)insertionPoint--
    return
  }
  if (btn == '←') {
    insertionPoint--
    if(insertionPoint<0)insertionPoint++
    return
  }
  if (shift) {
    if(btn=='π')btn='e'
    if(btn=='log()'){btn='ln()'
    insertionPoint+=2}
    if (btn=='menu') {
      if(currentScreen=='y=')localStorage.setItem('graph',output.innerText)
      currentScreen='main'
      output.textContent=''
      btn=''
    }
    if(btn=='(')btn='['
    if(btn==')')btn=']'
  }
  if(btn=='x²')btn=shift?'√':'²'
  if(btn=='exp')btn='E'
  if(btn=='sto→')btn='='
  if (btn == '1/x') {
    findButton('=').click()
    output.textContent = ''+(1/eval(output.textContent))
    return
  }
  if (btn == 'graph') {
    let graphs
    if(currentScreen=='y=')graphs=output.innerText.split('\n')
    else if(localStorage.getItem('graph'))graphs = localStorage.getItem('graph').split('\n')
    else graphs=[]
    currentScreen = 'graph'
    screen = document.getElementById('graph')
    screen.style.display='block'
    ctx = screen.getContext('2d')
    drawLine(ctx,screen.width/2,0,screen.width/2,screen.height,'black',2)
    drawLine(ctx,0,screen.height/2,screen.width,screen.height/2,'black',2)
    for (let i = 0; i <= screen.width; i++) {
      for (let j = 0; j <= screen.height; j++) {
          if(i%10==0&&j%10==0){
              drawDot(ctx,i,j,'black')
          }
      }
    }
    try {
      for(var item of graphs){graph(ctx,item.replaceAll('|',''))}
    } catch (error) {
      alert(error)
    }
    output.textContent=''
    return
  }
  if (currentScreen=='math') {
    currentScreen = 'main'
    output.textContent=outputContent
    let insert
    switch (btn) {
      case '1':
        insert = 'frac()'
        insertionPoint+=4
        break
      case '2':
        insert = 'abs()'
        insertionPoint+=3
        break
      case '3':
        insert = '³'
        break
      case '4':
        insert = '³√()'
        insertionPoint+=2
        break
      case '5':
        insert = '()ˣ√()'
        break
      case '6':
        insert = 'logBASE()'
        insertionPoint+=7
        break
      default:
        break
    }
    output.textContent=output.textContent.replace('|',insert)
    insertionPoint++
    return
  }
  if (btn == 'd←→f') {
    findButton('enter').click()
    let dec = parseFloat(output.textContent.replaceAll('|',''))
    output.textContent=frac(dec)
    window.insertionPoint=insertionPoint=output.textContent.length
    return
  }
  if(btn=='x!')btn='!'
  if (btn == 'enter') {
    if (shift) {
      btn = 'ans'
      insertionPoint+=2
    } else if (currentScreen == 'y=') {
      output.innerText += '\n'+`y${output.innerText.split('\n').length+1}=`
      insertionPoint=window.insertionPoint=output.innerText.length
      return
    } else {
      let evaluatedOutput
      try {
        window.ans = evaluatedOutput = eval(
          output.textContent.replaceAll('\xd7','*')
          .replaceAll('÷','/')
          .replaceAll(/√(\w+)/g,'√($1)')
          .replaceAll('√','Math.sqrt')
          .replaceAll('\n','')
          .replaceAll('^','**')
          .replaceAll('²','**2')
          .replaceAll(/([\d\.]+)!/g,'factorial($1)')
          .replaceAll(/│(.+)│/g,'Math.abs($1)')
          .replaceAll('|','')
          .replaceAll('ln','Math.log')
          .replaceAll('--','- -')
          .replaceAll('--','- -')
          .replaceAll('++','+ +')
          .replaceAll('++','+ +')
        )
      } catch (error) {
        evaluatedOutput = String(error)//.split(':')[0]
      }
      output.textContent = localStorage.ans = evaluatedOutput
      insertionPoint = output.textContent.length
      return
    }
  }
  if(btn=='│x│')btn='││'
  if(btn!='shift'){
    shift=false
    findButton('shift').style.borderColor='black'
  }
  let o = output.innerText.replace('|','')
  o=output.innerText = o.substring(0,insertionPoint)+btn+o.substring(insertionPoint,o.length)
  o=output.innerText = o.replaceAll(' ','')
  insertionPoint++
  if(/(sin|cos|tan|log)/.test(btn))insertionPoint+=3
  document.getElementById('graph').style.display='none'
}
function Button(props) {
  return (
    <div className="button">
      {(()=>{
        let textAboveButtons
        if(calculatorType=='scientific')textAboveButtons = <><span className="shiftOptions">{shiftButtons[props.index]}</span><br /></>
        if(calculatorType=='graphing')textAboveButtons = <><span className="shiftOptions">{shiftButtons[props.index]}</span><span className="alphaButtons">{alphaButtons[props.index]}</span><br /></>
        return textAboveButtons
      })()}
      <button onClick={()=>buttonPress(props)} >{props.btn}</button>
    </div>
  )
}
function findButton(btn) {
  let buttons=Array.from(document.querySelectorAll('button'))
  let index=buttons.findIndex(item=>item.textContent==btn)
  if(index!=-1)return buttons[index]
  return null
}
let addedKeyEvent = localStorage.getItem('addedKeyEvent')=='true'
if(!addedKeyEvent){
addedKeyEvent = true
setInterval(() => {
  if(currentScreen!='main'&&currentScreen!='y=')return
  window.insertionPoint=insertionPoint
  let str = output.innerText.replace('|','')
  str = str.substring(0,insertionPoint)+'|'+str.substring(insertionPoint,str.length)
  output.innerText=str
}, 250)
localStorage.setItem('addedKeyEvent','true')
document.addEventListener('keydown',event=>{
  let key = event.key
  switch (key) {
    case 'a':
      key = 'ans'
      break
    case 'c':
      key = 'clear'
      break
    case '*':
      if(calculatorType=='basic')key = '\xd7'
      break
    case '/':
      if(calculatorType=='basic')key = '÷'
      break
    case 'Enter':
      key = 'enter'
      break
    case 'e':
      key = 'exp'
      break
    case 'Backspace':
      key = 'del'
      break
    case 'f':
      key = 'd←→f'
      break
    case 's':
      key = 'shift'
      break
    case 'p':
      key = 'π'
      break
    case '!':
      key = 'x!'
      break
    case 'ArrowLeft':
      key = '←'
      break
    case 'ArrowRight':
      key = '→'
      break
    case '@':
      key = 'x²'
      break
    case 'l':
      key = 'log()'
      break
    case 'i':
      key = calculatorType=='basic'?'1/x':'sin()'
      break
    case 'o':
      key = 'cos()'
      break
    case 't':
      key = 'tan()'
      break
    default:
      break
  }
  let button = findButton(key)
  if(button)button.click()
})
}
export { BasicCalculator, ScientificCalculator, GraphingCalculator }