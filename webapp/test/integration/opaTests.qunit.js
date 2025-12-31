/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["dummyfiori/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
