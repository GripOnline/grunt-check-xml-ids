/*
 * grunt-check-xml-ids
 * https://github.com/GripOnline/grunt-check-xml-ids
 *
 * Copyright (c) 2024 Grip Online
 * Licensed under the MIT license.
 */

'use strict';

module.exports = function (grunt) {

  // Project configuration.
  grunt.initConfig({
    eslint: {
      all: [
        'Gruntfile.js',
        'eslint.config.js',
        'tasks/*.js',
        'test/*.js'
      ]
    },

    // Configuration to be run (and then tested).
    // use --force to run all of them as some will fail
    check_xml_ids: {
      equal_files: {
        files: [
          { src: 'test/fixtures/same10-1.xml' },
          { src: 'test/fixtures/same10-2.xml' }
        ]
      },
      missing_one: {
        files: [
          { src: 'test/fixtures/same10-1.xml' },
          { src: 'test/fixtures/same10-missing-one.xml' }
        ]
      },
      missing_two: {
        files: [
          { src: 'test/fixtures/same10-1.xml' },
          { src: 'test/fixtures/same10-missing-two.xml' }
        ]
      },
      plus_one: {
        files: [
          { src: 'test/fixtures/same10-1.xml' },
          { src: 'test/fixtures/same10-plus-one.xml' }
        ]
      },
      plus_two: {
        files: [
          { src: 'test/fixtures/same10-1.xml' },
          { src: 'test/fixtures/same10-plus-two.xml' }
        ]
      },
      all_files: {
        files: [
          { src: 'test/fixtures/*.xml' },
        ]
      },
      invalid_xml: {
        files: [
          { src: 'test/fixtures/invalid/unclosed-tag.xml' },
          { src: 'test/fixtures/same10-1.xml' }
        ]
      },
    }

  });

  // Actually load this plugin's task(s).
  grunt.loadTasks('tasks');

  // These plugins provide necessary tasks.
  grunt.loadNpmTasks('grunt-eslint');

  // Run the unit tests with the test runner of Node.js.
  grunt.registerTask('test', 'Run the unit tests', function () {
    var done = this.async();

    grunt.util.spawn({
      cmd: process.execPath,
      args: ['--test'].concat(grunt.file.expand('test/*_test.js')),
      opts: { stdio: 'inherit' }
    }, function (err) {
      done(!err);
    });
  });

  // By default, lint and run all tests.
  grunt.registerTask('default', ['eslint', 'test']);

};
