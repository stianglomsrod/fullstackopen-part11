# CI for a Python project

If six of us were working on a Python app and the first release was close, I'd start with a fairly short pipeline. I wouldn't want someone to wait ten minutes just to find out they left an unused import in a file.

I'd run `ruff check .` first. Then I'd run the tests with pytest. If the app uses a database, I'd start an empty test database and run the migrations on it. It's easy to forget a migration when you've already made the change by hand on your own machine.

For an app we ship as a Python package, I'd use `python -m build` to make a wheel and a source distribution. I'd also install the wheel in a fresh environment and try starting the app from outside the project folder. The tests might pass locally even if a file we need is missing from the package.

GitLab CI/CD and CircleCI would both be options. If we already kept the code on GitLab, I'd probably just use their hosted runners. That gives us more time to work on the release, and nobody has to look after another server.

Before deciding, I'd check how often we push, how long a typical run takes and how many jobs we need to run at once. I'd also ask whether the tests need access to anything on a private network. That could be a good reason to run our own runner even for a small team.
