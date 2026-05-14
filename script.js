const updateCounter = setInterval(() => {

    count++;

    userCount.innerText = count + "K";

    if (count === 25) {

        clearInterval(updateCounter);

    }

}, 80);


const activities = [

    {
        icon: "ri-shopping-bag-3-line",
        title: "New Product Added",
        text: "Nike Air Max Added Successfully"
    },

    {
        icon: "ri-user-add-line",
        title: "New User Registered",
        text: "5 New Users Joined Today"
    },

    {
        icon: "ri-money-rupee-circle-line",
        title: "Revenue Updated",
        text: "Today's Revenue Increased By 12%"
    },

    {
        icon: "ri-notification-3-line",
        title: "New Notification",
        text: "Server Maintenance Scheduled"
    }

];

const activityList = document.getElementById("activityList");

activities.forEach(activity => {

    activityList.innerHTML += `

<div class="activity-item">

<div class="activity-icon">
<i class="${activity.icon}"></i>
</div>

<div class="activity-text">
<h3>${activity.title}</h3>
<p>${activity.text}</p>
</div>

</div>

`;

});