const token = localStorage.getItem("token");

document.addEventListener("DOMContentLoaded", async () => {
    const token = await localStorage.getItem("token");

    const userName = document.getElementById("userName");
    const userEmail = document.getElementById("userEmail");
    const userLocation = document.getElementById("userLocation");

    try {
        const res = await fetch("/users/profile", {
            method: "GET",
            headers: {
                Authorization: "Bearer " + token
            }
        })
        const data = await res.json();
        if (!res.ok) {
            alert(data.message);
            return;
        }
        const formattedName = data.user.name
            .split(" ")
            .map(word =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            )
            .join(" ");

        userName.innerText = formattedName;
        userEmail.innerText = data.user.email;
        userLocation.innerText = `${data.user.location.area}, ${data.user.location.state}, ${data.user.location.country}`;
    }
    catch (error) {
        console.error(error);
    }
})

async function logOut() {
    try {
        if (token) {
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }
    }
    catch (error) {
        console.error(error);
    }
}

async function deleteUser() {
    try {
        const isConfirmed = confirm("Are you sure, you want to Delete Account?\nThis Process cannot be Undone.");
        if (isConfirmed) {
            const res = await fetch("/users/delete-account", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token
                }
            })
            const data = await res.json();
            if (!res.ok) {
                alert(data.message);
                return;
            }
            alert(data.message);
            localStorage.removeItem("token");
            window.location.href = "signup.html";
        }
        else {
            return;
        }
    }
    catch (error) {
        console.error(error);
    }
}

async function editInfo() {
    try {
        const userName = document.getElementById("userName");
        const userEmail = document.getElementById("userEmail");

        const newName = prompt("Update Name", userName.innerText);
        const newEmail = prompt("Update Email Id", userEmail.innerText);

        if (!newName || !newEmail) {
            return;
        }

        const res = await fetch("/users/update-info", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token
            },
            body: JSON.stringify({ name: newName, email: newEmail })
        })
        const data = await res.json();
        if (!res.ok) {
            alert(data.message);
            return;
        }

        userName.innerText = newName;
        userEmail.innerText = newEmail;

        alert(data.message);
    }
    catch (error) {
        console.error(error);
    }
}

async function refreshLocation() {

    try {

        const userLocation = document.getElementById("userLocation");

        userLocation.innerText = "Fetching...";

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                try {

                    const latitude =
                        position.coords.latitude;

                    const longitude =
                        position.coords.longitude;

                    // Reverse Geocoding

                    const geoRes = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                    );

                    const geoData =
                        await geoRes.json();

                    const curLocation = {

                        area:
                            geoData.address.city ||
                            geoData.address.town ||
                            geoData.address.village,

                        state:
                            geoData.address.state,

                        postal:
                            geoData.address.postcode,

                        country:
                            geoData.address.country,

                        latitude,
                        longitude

                    };

                    // Update backend

                    const res = await fetch(
                        "/users/new-location",
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    "Bearer " + token
                            },

                            body: JSON.stringify({
                                location: curLocation
                            })
                        }
                    );

                    const data =
                        await res.json();

                    if (!res.ok) {

                        alert(data.message);
                        return;

                    }

                    // Update UI

                    userLocation.innerText =
                        `${curLocation.area}, ${curLocation.state}`;

                    alert(data.message);

                }
                catch (error) {

                    console.error(error);

                }

            },

            (error) => {

                alert(
                    "Please allow location access."
                );

                console.error(error);

            }

        );

    }
    catch (error) {

        console.error(error);

    }

}