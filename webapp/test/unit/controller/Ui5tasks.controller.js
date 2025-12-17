/*global QUnit*/

sap.ui.define([
	"com/varun/project4/project4/controller/Ui5tasks.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Ui5tasks Controller");

	QUnit.test("I should test the Ui5tasks controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
