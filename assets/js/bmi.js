'use strict';
// BMI and body-shape calculators.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function num(id) { var v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : NaN; }
  function show(id, html, kind) {
    var box = $(id);
    box.className = 'alert alert-' + (kind || 'info') + ' mt-3';
    box.innerHTML = html;
    box.hidden = false;
  }
  function bmiCategory(b) {
    if (b < 18.5) return 'Underweight';
    if (b < 25) return 'Normal weight';
    if (b < 30) return 'Overweight';
    return 'Obese';
  }
  function calculateBMI() {
    var w = num('weight'), h = num('height');
    if (isNaN(w) || isNaN(h)) return show('bmi-result', 'Please enter your weight and height as positive numbers.', 'danger');
    if ($('height-unit').value === 'cm') h = h / 100;
    if (h < 0.5 || h > 2.8) return show('bmi-result', 'Height looks wrong. Check the unit (m or cm).', 'danger');
    var b = w / (h * h);
    show('bmi-result', 'Your BMI is <strong>' + b.toFixed(1) + '</strong> (' + bmiCategory(b) + ').', 'success');
  }
  function bodyShape(bust, waist, hip, shoulder) {
    var top = Math.max(bust, shoulder), diff = function (a, b) { return Math.abs(a - b) / Math.max(a, b); };
    if (waist / Math.max(bust, hip) >= 0.85 && hip >= bust * 0.95 && bust >= hip * 0.95 ) return waist >= bust ? 'Apple' : 'Rectangle';
    if (diff(bust, hip) <= 0.05 && waist / hip <= 0.75) return 'Hourglass';
    if (hip > bust * 1.05) return 'Pear';
    if (bust > hip * 1.05) return 'Inverted Triangle';
    return 'Rectangle';
  }
  function calculateShape() {
    var vals = ['bust', 'waist', 'hip', 'shoulder'].map(num);
    if (vals.some(isNaN)) return show('shape-result', 'Please fill in all four measurements with positive numbers.', 'danger');
    if ($('measure').value === 'cm') vals = vals.map(function (v) { return v / 2.54; });
    show('shape-result', 'Your body shape looks like <strong>' + bodyShape(vals[0], vals[1], vals[2], vals[3]) + '</strong>.', 'success');
  }
  function clear(ids, result) {
    ids.forEach(function (id) { $(id).value = ''; });
    $(result).hidden = true;
  }
  document.addEventListener('DOMContentLoaded', function () {
    $('calc-bmi').addEventListener('click', calculateBMI);
    $('clear-bmi').addEventListener('click', function () { clear(['weight', 'height'], 'bmi-result'); });
    $('calc-shape').addEventListener('click', calculateShape);
    $('clear-shape').addEventListener('click', function () { clear(['bust', 'waist', 'hip', 'shoulder'], 'shape-result'); });
  });
})();
