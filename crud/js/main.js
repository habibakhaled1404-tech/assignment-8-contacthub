var contactName = document.getElementById("fullName")
var contactNumber = document.getElementById("phoneNumber")
var emailAddress = document.getElementById("emailAddress")
var contactAddress = document.getElementById("address")
var contactGroup = document.getElementById("group")
var contactNotes = document.getElementById("notes")
var favorite = document.getElementById("isFavorite")
var emergency = document.getElementById("isEmergency")
var addBtn = document.getElementById("addBtn")
var updateBtn = document.getElementById("updateBtn")
var editIndex = null
var contactDetails = []

if (localStorage.getItem("contactsArray") !== null) {
  contactDetails = JSON.parse(localStorage.getItem("contactsArray"))
  showContacts(contactDetails)
}

function contactCard() {
  var nameOk = validate(nameRegex, contactName)
  var phoneOk = validate(phoneRegex, contactNumber)
  var emailOk = true
  if (emailAddress.value.trim() !== "") {
    emailOk = validate(emailRegex, emailAddress)
  }
  if (!nameOk || !phoneOk || !emailOk) return

  var contact = {
    name: contactName.value,
    number: contactNumber.value,
    email: emailAddress.value,
    address: contactAddress.value,
    group: contactGroup.value,
    notes: contactNotes.value,
    isFavorite: favorite.checked,
    isEmergency: emergency.checked
  }
  contactDetails.push(contact)
  localStorage.setItem("contactsArray", JSON.stringify(contactDetails))
  clearInputValues()
  showContacts(contactDetails)

  bootstrap.Modal.getInstance(document.getElementById("addContactModal")).hide()

  Swal.fire({
    icon: "success",
    title: "Contact added",
    showConfirmButton: false,
    timer: 1500
  })
}

function clearInputValues() {
  contactName.value = null
  contactNumber.value = null
  emailAddress.value = null
  contactAddress.value = null
  contactGroup.value = null
  contactNotes.value = null
  favorite.checked = false
  emergency.checked = false

  contactName.classList.remove("is-valid", "is-invalid")
  contactNumber.classList.remove("is-valid", "is-invalid")
  emailAddress.classList.remove("is-valid", "is-invalid")
}

function showContacts(array) {
  var cartona = ""
  for (var i = 0; i < array.length; i++) {
    cartona += `<div class="col-md-6">
                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar bg-danger">
                      ${array[i].name.charAt(0).toUpperCase()}
                      </div>
                      <div class="contact-info">
                        <h4>${array[i].name}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${array[i].number}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${array[i].email}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${array[i].address}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag other">${array[i].group}</span>
                    </div>
                    <div class="contact-actions">
                      <a href="tel:${array[i].number}" class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                      </a>
                      <a href="mailto:${array[i].email}" class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                      </a>
                      <button onclick="favorites(${contactDetails.indexOf(array[i])})" class="contact-action favorite" title="Favorite">
                        <i class="far fa-star ${array[i].isFavorite ? "d-none" : ""}"></i>
                        <i class="fa-solid fa-star ${array[i].isFavorite ? "" : "d-none"}" style="color: rgb(255, 212, 59)"></i>
                      </button>
                      <button onclick="emergencies(${contactDetails.indexOf(array[i])})" class="contact-action emergency" title="Emergency">
                        <i class="far fa-heart ${array[i].isEmergency ? "d-none" : ""}"></i>
                        <i class="fa-solid fa-heart-pulse ${array[i].isEmergency ? "" : "d-none"}"style="color:rgb(255, 0, 0)"></i>
                      </button>
                      <button onclick="editContact(${i})" class="contact-action" title="Edit">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
        `
  }
  if (array.length === 0) {
    cartona = `<div class="col-12 text-center  text-secondary py-5">
                 <div class="empty-icon">
                   <i class="fas fa-address-book fs-3 pb-3"></i>
                 </div>
                 <h5>No contacts found</h5>
                 <p>Click "Add Contact" to get started</p>
               </div>`
  }
  document.getElementById("rowData").innerHTML = cartona
  showFavorites()
  showEmergency()
  counters()
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "This contact will be deleted.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    confirmButtonText: "Yes, delete it"
  }).then(function (result) {
    if (!result.isConfirmed) return

    if (editIndex === index) {
      editIndex = null
      clearInputValues()
      updateBtn.classList.add("d-none")
      addBtn.classList.remove("d-none")
    }
    contactDetails.splice(index, 1)
    localStorage.setItem("contactsArray", JSON.stringify(contactDetails))
    showContacts(contactDetails)
  })
}

function editContact(index) {
  editIndex = index
  contactName.value = contactDetails[index].name
  contactNumber.value = contactDetails[index].number
  emailAddress.value = contactDetails[index].email
  contactAddress.value = contactDetails[index].address
  contactGroup.value = contactDetails[index].group
  contactNotes.value = contactDetails[index].notes
  favorite.checked = contactDetails[index].isFavorite
  emergency.checked = contactDetails[index].isEmergency

  addBtn.classList.add("d-none")
  updateBtn.classList.remove("d-none")

  var modalEl = document.getElementById("addContactModal")
  bootstrap.Modal.getOrCreateInstance(modalEl).show()
}

function updateCard() {
  if (editIndex === null) return
  var nameOk = validate(nameRegex, contactName)
  var phoneOk = validate(phoneRegex, contactNumber)
  var emailOk = true
  if (emailAddress.value.trim() !== "") {
    emailOk = validate(emailRegex, emailAddress)
  }
  if (!nameOk || !phoneOk || !emailOk) return

  var contact = contactDetails[editIndex]
  contact.name = contactName.value
  contact.number = contactNumber.value
  contact.email = emailAddress.value
  contact.address = contactAddress.value
  contact.group = contactGroup.value
  contact.notes = contactNotes.value
  contact.isFavorite = favorite.checked
  contact.isEmergency = emergency.checked

  localStorage.setItem("contactsArray", JSON.stringify(contactDetails))
  clearInputValues()
  showContacts(contactDetails)

  bootstrap.Modal.getInstance(document.getElementById("addContactModal")).hide()

  editIndex = null
  updateBtn.classList.add("d-none")
  addBtn.classList.remove("d-none")

  Swal.fire({
    icon: "success",
    title: "Contact updated",
    showConfirmButton: false,
    timer: 1500
  })
}

document.getElementById("addContactModal").addEventListener("hidden.bs.modal",
  function () {
    editIndex = null
    clearInputValues()
    updateBtn.classList.add("d-none")
    addBtn.classList.remove("d-none")
  })

function searchContacts() {
  var searchInputValue = document.getElementById("searchInput").value.trim().toLowerCase()
  var searchArray = []

  for (var i = 0; i < contactDetails.length; i++) {
    var contact = contactDetails[i]
    if (
      contact.name.toLowerCase().includes(searchInputValue) ||
      contact.email.toLowerCase().includes(searchInputValue) ||
      contact.number.includes(searchInputValue)
    ) {
      searchArray.push(contact)
    }
  }

  showContacts(searchArray)
}

function favorites(index) {
  contactDetails[index].isFavorite = !contactDetails[index].isFavorite
  localStorage.setItem("contactsArray", JSON.stringify(contactDetails))
  searchContacts()
}

function showFavorites() {
  var cartona = ""
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].isFavorite) {
      cartona += `<div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    ${contactDetails[i].name.charAt(0).toUpperCase()}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactDetails[i].name}</h5>
                    <p>${contactDetails[i].number}</p>
                  </div>
                  <a href="tel:${contactDetails[i].number}" class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </a>
                </div>`
    }
  }
  document.getElementById("favoritesList").innerHTML = cartona
}

function emergencies(index) {
  contactDetails[index].isEmergency = !contactDetails[index].isEmergency
  localStorage.setItem("contactsArray", JSON.stringify(contactDetails))
  searchContacts()
}

function showEmergency() {
  var cartona = ""
  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].isEmergency) {
      cartona += `<div class="sidebar-contact-card">
                <div class="sidebar-contact-avatar" style="background: #ef4444">
                  ${contactDetails[i].name.charAt(0).toUpperCase()}
                </div>
                <div class="sidebar-contact-info">
                  <h5>${contactDetails[i].name}</h5>
                  <p>${contactDetails[i].number}</p>
                </div>
                <a href="tel:${contactDetails[i].number}" class="sidebar-call-btn emergency-call">
                  <i class="fas fa-phone"></i>
                </a>
              </div>`
    }
  }
  document.getElementById("emergencyList").innerHTML = cartona
}

function counters() {
  var favCount = 0
  var emergencyCount = 0

  for (var i = 0; i < contactDetails.length; i++) {
    if (contactDetails[i].isFavorite)
      favCount++
    if (contactDetails[i].isEmergency)
      emergencyCount++
  }

  document.getElementById("totalContacts").textContent = contactDetails.length
  document.getElementById("favoritesCount").textContent = favCount
  document.getElementById("emergencyCount").textContent = emergencyCount
  document.getElementById("contactsCount").textContent = contactDetails.length
}

var nameRegex = /^[A-Za-z\u0600-\u06FF ]{3,}$/
var phoneRegex = /^01[0125][0-9]{8}$/
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(regex, input) {
  if (regex.test(input.value.trim())) {
    input.classList.add("is-valid")
    input.classList.remove("is-invalid")
    return true
  } else {
    input.classList.add("is-invalid")
    input.classList.remove("is-valid")
    return false
  }
}

function validateEmail() {
  if (emailAddress.value.trim() === "") {
    emailAddress.classList.remove("is-valid", "is-invalid")
  } else {
    validate(emailRegex, emailAddress)
  }
}

