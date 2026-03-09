let thrivingList=[];
let strugglingList=[];
let currentStatus='all';

let totalCount=document.getElementById('total');
let thrivingCount=document.getElementById('thriving');
let strugglingCount=document.getElementById('struggling');
let allCardSection=document.getElementById('allcards');

//const mainContainer=document.querySelector('main');


function calculateCount(){
    totalCount.innerText=allCardSection.children.length;
    thrivingCount.innerText=thrivingList.length;
    strugglingCount.innerText=strugglingList.length;
}
calculateCount();

document.getElementById('btn-all').addEventListener('click',function(){
    allCardSection.classList.remove('hidden');
    filterSection.classList.add('hidden');
    filterSection2.classList.add('hidden');

    
})
document.getElementById('btn-thriving').addEventListener('click',function(){
   
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        filterSection2.classList.add('hidden');
        
         renderThriving();
   
})
document.getElementById('btn-struggling').addEventListener('click',function(){
    allCardSection.classList.add('hidden');
        filterSection.classList.add('hidden');
        filterSection2.classList.remove('hidden');
        
        renderStruggling();
})

document.querySelector('main').addEventListener('click',function(event){

   // console.log(event.target.classList.contains('thriving-btn'));
        if(event.target.classList.contains('thriving-btn')){
            const parentNode=event.target.parentNode.parentNode;
    const plantName=parentNode.querySelector('.plantName').innerText;
    const latin=parentNode.querySelector('.latin').innerText;
    const light=parentNode.querySelector('.light').innerText;
    const water=parentNode.querySelector('.water').innerText;
    const app=parentNode.querySelector('.app').innerText;
    const notes=parentNode.querySelector('.notes').innerText;

        parentNode.querySelector('.app').innerText='thrive';

    const cardInfo={
        plantName,
        latin,
        water,
        light,
        app:'thrive',
        notes
    };
    
    const plantExist =thrivingList.find(item=> item.plantName ==cardInfo.plantName);



    if(!plantExist){
        thrivingList.push(cardInfo);
    }

    strugglingList=strugglingList.filter(item => item.plantName !=cardInfo.plantName);

    if(currentStatus='struggling-btn')
    {
     renderStruggling();
    }



   
    calculateCount();
   
    }
    else if(event.target.classList.contains('struggling-btn')){

        const parentNode=event.target.parentNode.parentNode;
    const plantName=parentNode.querySelector('.plantName').innerText;
    const latin=parentNode.querySelector('.latin').innerText;
    const light=parentNode.querySelector('.light').innerText;
    const water=parentNode.querySelector('.water').innerText;
    const app=parentNode.querySelector('.app').innerText;
    const notes=parentNode.querySelector('.notes').innerText;

         parentNode.querySelector('.app').innerText='struggling';

    const cardInfo={
        plantName,
        latin,
        water,light,
        app:'struggling',
        notes
    };
    
    const plantExist =strugglingList.find(item=> item.plantName ==cardInfo.plantName);

   
    if(!plantExist){
        strugglingList.push(cardInfo);
    }

     thrivingList=thrivingList.filter(item => item.plantName !=cardInfo.plantName);

    if(currentStatus='thriving-btn')
    {
     renderThriving();
    }

    calculateCount();
   
    }
})

 const filterSection=document.getElementById('filtered-section');
 function renderThriving (){
    filterSection.innerHTML='';

    for(let thrive of thrivingList){
       // console.log(thrive);
        let div=document.createElement('div');
       // div.className='flex justify-between border-2 border-gray-300 p-6 mb-5';
        div.innerHTML=`
        <div class="flex justify-between border-2 border-gray-300 p-6 mb-5">
            <div>
                <h2   class="plantName text-2xl font-semibold">${thrive.plantName}</h2>
                <p class="latin text-gray-400 mb-3">Latin Name</p>
                <div class="flex gap-2">
                <p class="light bg-gray-300 py-2 p-2 rounded-lg">Bright Indicate</p>
                <p  class="water bg-gray-300 py-2 p-2 rounded-lg">Weekly</p>
                </div>
                <br><br>
                <p class="app bg-gray-300 text-center p-2 w-[150px] rounded-lg">${thrive.app}</p>
                <p class="notes text-gray-400 my-3">New leaf unfurling by the east window</p>
                <button class="btn btn-success btn-outline thriving-btn">Thriving</button>
                <button class="btn btn-error btn-outline struggling-btn">Struggling</button>
                
                
            </div>
            <div class="btn btn-error">Delete</div>
            </div>
        `;
        filterSection.appendChild(div);
    }
 }
 const filterSection2=document.getElementById('filter-section');
 function  renderStruggling (){
    filterSection2.innerHTML='';

    for(let struggle of strugglingList){
        console.log(struggle);
        let div=document.createElement('div');
       // div.className='flex justify-between border-2 border-gray-300 p-6 mb-5';
        div.innerHTML=`
        <div class="flex justify-between border-2 border-gray-300 p-6 mb-5">
            <div>
                <h2   class="plantName text-2xl font-semibold">${struggle.plantName}</h2>
                <p class="latin text-gray-400 mb-3">Latin Name</p>
                <div class="flex gap-2">
                <p class="light bg-gray-300 py-2 p-2 rounded-lg">Bright Indicate</p>
                <p  class="water bg-gray-300 py-2 p-2 rounded-lg">Weekly</p>
                </div>
                <br><br>
                <p class="app bg-gray-300 text-center p-2 w-[150px] rounded-lg">${struggle.app}</p>
                <p class="notes text-gray-400 my-3">New leaf unfurling by the east window</p>
                <button class="btn btn-success btn-outline thriving-btn">Thriving</button>
                <button class="btn btn-error btn-outline struggling-btn">Struggling</button>
                
                
            </div>
            <div class="btn btn-error">Delete</div>
            </div>
        `;
        filterSection2.appendChild(div);
    }
 }



