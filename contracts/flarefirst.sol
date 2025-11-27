// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FirstFlare {
    string public message;

    constructor(string memory _msg) {
        message = _msg;
    }

    function setMessage(string calldata _msg) external {
        message = _msg;
    }
}
