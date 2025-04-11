    let input = document.getElementById('input')
    let opearators = document.querySelectorAll('.op')
  
  

     function show(val)
    {
      input.value +=(val)
    }
    function clearDisplay()
    {
      input.value = ""
    }
    function calculate()
    {
      try{
      input.value = eval(input.value)
      }
      catch{
        input.value = "SyntaxError"
      }
    }
    function clearLastElement()
    {
      input.value = input.value.slice(0,-1)
    }
    
    input.addEventListener('keypress' ,function(event){
       event.preventDefault()
    }
    )