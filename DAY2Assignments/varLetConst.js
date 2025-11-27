const browserName="Chrome1"

function getBrowserName(browser)
{
    if(browser==="Chrome")
    {
        var browserName="Chrome2"
    }

    console.log("browsernames is ::"+browserName);
    
}

getBrowserName("Chrome")

getBrowserName("Firefox")

// O/P:
// browsernames is ::Chrome2
// browsernames is ::undefined

// const browserName="Chrome1"

//  function getBrowserName(browser)
//  {
//      if(browser==="Chrome")
//      {
//          let browserName="CHROME2"
//     }

//     console.log("browsernames is ::"+browserName);
    
//  }

//  getBrowserName("Chrome")

//  getBrowserName("Firefox")

// O/P:
// browsernames is ::Chrome1
// browsernames is ::Chrome1