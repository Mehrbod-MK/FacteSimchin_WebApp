// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

const ELEM_ID_GAME_LOADING = "GAME_LOADING";
const ELEM_ID_GAME_VIEW = "GAME_VIEW";
const ELEM_ID_GAME_ERROR_MODAL = "GAME_ERROR_MODAL";
const ELEM_ID_GAME_ERROR_MODAL_TEXT = "GAME_ERROR_MODAL_TEXT";
const ELEM_ID_GAME_ERROR_HTTP_CODE = "GAME_ERROR_HTTP_CODE";

function $(id) {
    return document.getElementById(id);
}

async function fetchGameView(url) {
    $(ELEM_ID_GAME_LOADING).classList.remove("hidden");
    const fetchViewResponse = await fetch(url);
    $(ELEM_ID_GAME_LOADING).classList.add("hidden");
    if (!fetchViewResponse.ok) {
        $(ELEM_ID_GAME_ERROR_MODAL_TEXT).innerText = await fetchViewResponse.text();
        $(ELEM_ID_GAME_ERROR_HTTP_CODE).innerText = fetchViewResponse.status.toString();
        $(ELEM_ID_GAME_ERROR_MODAL).showModal();
        return;
    }
    $(ELEM_ID_GAME_VIEW).innerHTML = await fetchViewResponse.text();
}
