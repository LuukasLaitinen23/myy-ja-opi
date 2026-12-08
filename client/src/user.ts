import { fetchData } from "./functions";
import { getUserReceivedReviews, calculateAverage } from "./reviews";
import { User, NewUser } from "./types/user_types";
import { apiUrl, imgUrl } from "./variables";

const getUserById = async (id: number): Promise<User> => {
    return await fetchData(`${apiUrl}users/${id}`);
}

const registerUser = async(form: FormData): Promise<NewUser | void> => {

    const options: RequestInit = {
        method: "POST",
        body: form
    }

    return await fetchData(`${apiUrl}users`, options)
}

const updateUser = async(form: FormData): Promise<User | void> => {
  const token = window.localStorage.getItem('token');

  if (!token) {
    throw new Error('Sinulla ei ole oikeuksia muokata käyttäjäprofiilia.');
  }

  const id = form.get("user_id");
  form.delete("user_id");

  const options: RequestInit = {
    method: "PUT",
    headers: {
      Authorization: 'Bearer ' + token,
    },
    body: form
  }

  return await fetchData(`${apiUrl}users/${id}`, options)
}

const avatarPreview = () => {
  document.getElementById('avatar')!.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      document.getElementById('avatar-big-img')!.src =
        URL.createObjectURL(file);
      document.getElementById('image-name')!.textContent = file.name;
    }
  });

}

const renderUserProfile = (userData: User) => {
  // variables
  const {username, first_name, last_name, email, avatar} = userData;

  // user card
  document.querySelector('#user-name')!.textContent = username;
  document.querySelector('#user-first-name')!.textContent = first_name;
  document.querySelector('#user-last-name')!.textContent = last_name;
  document.querySelector('#user-email')!.textContent = email;

  // avatar
  document.querySelector('#user-avatar')!.src = `${imgUrl}${avatar}`;
};

const renderProductSeller = async (userData: User) => {

  // variables
  const {user_id, username, avatar} = userData;
  // user card
  document.querySelector('#product-seller-name')!.textContent = `${username}`;
  document.querySelector('#product-seller-info')!.href =
    `user.html?=${user_id}`;
  const sellerAvatar = document.querySelector('#product-seller-avatar')!;

  if (avatar && avatar !== 'default_avatar.png') {
    sellerAvatar.src = `${imgUrl}${avatar}`;
  } else {
    sellerAvatar.src = 'images/user-svgrepo-com.svg';
  }
  // user avg ratings
  const rating = calculateAverage(await getUserReceivedReviews(user_id));
  document.querySelector('#product-seller-rating')!.textContent = `${rating}`;
};

export {getUserById, registerUser, updateUser, avatarPreview, renderProductSeller, renderUserProfile }
